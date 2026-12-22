<?php

namespace App\Services;

use App\Models\ExpenseItem;
use App\Models\IncomeItem;
use App\Models\User;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class GuestService
{
    private const LIFETIME_DAYS = 1;

    private const PRUNE_LIMIT = 50;

    private const CATEGORIES = [
        ['income', '給与', '#81c784'],
        ['income', '副業', '#7ec8e3'],
        ['expense', '家賃', '#f48fb1'],
        ['expense', '食費', '#ffb74d'],
        ['expense', '光熱費', '#4dd0e1'],
        ['expense', '通信費', '#ba68c8'],
        ['expense', '交際費', '#9575cd'],
    ];

    private const FIXED_COSTS = [
        ['家賃', 72000, '家賃'],
        ['スマホ代', 4800, '通信費'],
    ];

    private const FOOD = [38000, 34500, 41200, 36800, 43500, 37900, 40100, 44600, 35200, 38700, 36400, 42800];

    private const UTILITIES = [16800, 17200, 14300, 11500, 9200, 8900, 11800, 13400, 10900, 9400, 10600, 14900];

    private const SOCIAL = [12000, 8000, 24000, 15000, 128000, 9000, 18000, 146000, 11000, 14000, 16000, 32000];

    private const SIDE_JOBS = [3 => 18000, 9 => 36000];

    public function start(): User
    {
        $this->pruneExpired();

        return DB::transaction(function () {
            $user = new User;
            $user->forceFill([
                'name' => 'ゲスト',
                'email' => 'guest-'.Str::uuid().'@guest.invalid',
                'password' => Str::random(40),
                'guest_expires_at' => now()->addDays(self::LIFETIME_DAYS),
            ])->save();

            $this->fillSample($user, now());

            return $user;
        });
    }

    public function discard(?User $user): void
    {
        if (! $user?->is_guest) {
            return;
        }

        DB::transaction(function () use ($user) {
            $user->tokens()->delete();
            $user->delete();
        });
    }

    private function pruneExpired(): void
    {
        User::whereNotNull('guest_expires_at')
            ->where('guest_expires_at', '<=', now())
            ->limit(self::PRUNE_LIMIT)
            ->get()
            ->each(fn (User $user) => $this->discard($user));
    }

    private function fillSample(User $user, Carbon $today): void
    {
        $categoryIds = [];
        foreach (self::CATEGORIES as [$type, $name, $color]) {
            $categoryIds[$name] = $user->categories()->create(compact('type', 'name', 'color'))->id;
        }

        $incomes = [];
        $expenses = [];
        for ($month = 1; $month <= $today->month; $month++) {
            $row = fn (string $name, int $amount, string $category) => [
                'user_id' => $user->id,
                'year' => $today->year,
                'month' => $month,
                'name' => $name,
                'amount' => $amount,
                'category_id' => $categoryIds[$category],
                'created_at' => $today,
                'updated_at' => $today,
            ];

            $incomes[] = $row('給与', 260000, '給与');
            if (isset(self::SIDE_JOBS[$month])) {
                $incomes[] = $row('副業', self::SIDE_JOBS[$month], '副業');
            }

            $expenses[] = $row('スーパー', self::FOOD[$month - 1], '食費');
            $expenses[] = $row('電気・ガス', self::UTILITIES[$month - 1], '光熱費');
            $expenses[] = $row('おでかけ', self::SOCIAL[$month - 1], '交際費');
            if ($month < $today->month) {
                foreach (self::FIXED_COSTS as [$name, $amount, $category]) {
                    $expenses[] = $row($name, $amount, $category);
                }
            }
        }
        IncomeItem::insert($incomes);
        ExpenseItem::insert($expenses);

        foreach (self::FIXED_COSTS as [$name, $amount, $category]) {
            $user->expenseTemplates()->create([
                'name' => $name,
                'amount' => $amount,
                'category_id' => $categoryIds[$category],
            ]);
        }

        $user->accountBalances()->create([
            'year' => $today->year,
            'month' => $today->month,
            'amount' => 640000,
        ]);
    }
}
